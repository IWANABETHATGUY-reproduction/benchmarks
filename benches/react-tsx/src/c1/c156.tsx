import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component469 } from '../c4/c469';
import { Component470 } from '../c4/c470';
import { Component471 } from '../c4/c471';

interface Item156<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode156 { Compact, Expanded, Hidden }

export interface Component156Props extends BaseProps {
  label?: string;
  initialMode?: Mode156;
  children?: ReactNode;
}

function computeItems156(seed: number, size: number): Item156[] {
  const items: Item156[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 245) % 997 });
  }
  return items;
}

function statusLabel(status: Status): string {
  switch (status) {
    case Status.Idle: return 'Idle';
    case Status.Loading: return 'Loading…';
    case Status.Ready: return 'Ready';
    case Status.Error: return 'Error';
    default: return assertNever(status);
  }
}

export function Component156({ id, depth, className, onSelect, label = 'Component 156', initialMode = Mode156.Compact }: Component156Props) {
  const [mode, setMode] = useState<Mode156>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems156(245, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode156.Compact ? Mode156.Expanded : Mode156.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode156.Hidden) return null;

  return (
    <section className={classNames('component-156', className, mode === Mode156.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode156.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component469 id={id + '-469'} depth={depth + 1} onSelect={onSelect} />
        <Component470 id={id + '-470'} depth={depth + 1} onSelect={onSelect} />
        <Component471 id={id + '-471'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
