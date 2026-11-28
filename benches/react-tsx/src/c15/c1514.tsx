import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4543 } from '../c45/c4543';
import { Component4544 } from '../c45/c4544';
import { Component4545 } from '../c45/c4545';

interface Item1514<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1514 { Compact, Expanded, Hidden }

export interface Component1514Props extends BaseProps {
  label?: string;
  initialMode?: Mode1514;
  children?: ReactNode;
}

function computeItems1514(seed: number, size: number): Item1514[] {
  const items: Item1514[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 334) % 997 });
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

export function Component1514({ id, depth, className, onSelect, label = 'Component 1514', initialMode = Mode1514.Compact }: Component1514Props) {
  const [mode, setMode] = useState<Mode1514>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1514(334, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1514.Compact ? Mode1514.Expanded : Mode1514.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1514.Hidden) return null;

  return (
    <section className={classNames('component-1514', className, mode === Mode1514.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1514.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4543 id={id + '-4543'} depth={depth + 1} onSelect={onSelect} />
        <Component4544 id={id + '-4544'} depth={depth + 1} onSelect={onSelect} />
        <Component4545 id={id + '-4545'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
