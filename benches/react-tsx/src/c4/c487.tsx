import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1462 } from '../c14/c1462';
import { Component1463 } from '../c14/c1463';
import { Component1464 } from '../c14/c1464';

interface Item487<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode487 { Compact, Expanded, Hidden }

export interface Component487Props extends BaseProps {
  label?: string;
  initialMode?: Mode487;
  children?: ReactNode;
}

function computeItems487(seed: number, size: number): Item487[] {
  const items: Item487[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 976) % 997 });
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

export function Component487({ id, depth, className, onSelect, label = 'Component 487', initialMode = Mode487.Compact }: Component487Props) {
  const [mode, setMode] = useState<Mode487>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems487(976, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode487.Compact ? Mode487.Expanded : Mode487.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode487.Hidden) return null;

  return (
    <section className={classNames('component-487', className, mode === Mode487.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode487.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1462 id={id + '-1462'} depth={depth + 1} onSelect={onSelect} />
        <Component1463 id={id + '-1463'} depth={depth + 1} onSelect={onSelect} />
        <Component1464 id={id + '-1464'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
