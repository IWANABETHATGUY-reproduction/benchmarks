import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2308 } from '../c23/c2308';
import { Component2309 } from '../c23/c2309';
import { Component2310 } from '../c23/c2310';

interface Item769<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode769 { Compact, Expanded, Hidden }

export interface Component769Props extends BaseProps {
  label?: string;
  initialMode?: Mode769;
  children?: ReactNode;
}

function computeItems769(seed: number, size: number): Item769[] {
  const items: Item769[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 992) % 997 });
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

export function Component769({ id, depth, className, onSelect, label = 'Component 769', initialMode = Mode769.Compact }: Component769Props) {
  const [mode, setMode] = useState<Mode769>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems769(992, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode769.Compact ? Mode769.Expanded : Mode769.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode769.Hidden) return null;

  return (
    <section className={classNames('component-769', className, mode === Mode769.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode769.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2308 id={id + '-2308'} depth={depth + 1} onSelect={onSelect} />
        <Component2309 id={id + '-2309'} depth={depth + 1} onSelect={onSelect} />
        <Component2310 id={id + '-2310'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
