import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1840 } from '../c18/c1840';
import { Component1841 } from '../c18/c1841';
import { Component1842 } from '../c18/c1842';

interface Item613<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode613 { Compact, Expanded, Hidden }

export interface Component613Props extends BaseProps {
  label?: string;
  initialMode?: Mode613;
  children?: ReactNode;
}

function computeItems613(seed: number, size: number): Item613[] {
  const items: Item613[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 689) % 997 });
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

export function Component613({ id, depth, className, onSelect, label = 'Component 613', initialMode = Mode613.Compact }: Component613Props) {
  const [mode, setMode] = useState<Mode613>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems613(689, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode613.Compact ? Mode613.Expanded : Mode613.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode613.Hidden) return null;

  return (
    <section className={classNames('component-613', className, mode === Mode613.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode613.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1840 id={id + '-1840'} depth={depth + 1} onSelect={onSelect} />
        <Component1841 id={id + '-1841'} depth={depth + 1} onSelect={onSelect} />
        <Component1842 id={id + '-1842'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
