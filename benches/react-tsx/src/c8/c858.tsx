import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2575 } from '../c25/c2575';
import { Component2576 } from '../c25/c2576';
import { Component2577 } from '../c25/c2577';

interface Item858<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode858 { Compact, Expanded, Hidden }

export interface Component858Props extends BaseProps {
  label?: string;
  initialMode?: Mode858;
  children?: ReactNode;
}

function computeItems858(seed: number, size: number): Item858[] {
  const items: Item858[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 699) % 997 });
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

export function Component858({ id, depth, className, onSelect, label = 'Component 858', initialMode = Mode858.Compact }: Component858Props) {
  const [mode, setMode] = useState<Mode858>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems858(699, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode858.Compact ? Mode858.Expanded : Mode858.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode858.Hidden) return null;

  return (
    <section className={classNames('component-858', className, mode === Mode858.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode858.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2575 id={id + '-2575'} depth={depth + 1} onSelect={onSelect} />
        <Component2576 id={id + '-2576'} depth={depth + 1} onSelect={onSelect} />
        <Component2577 id={id + '-2577'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
