import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2563 } from '../c25/c2563';
import { Component2564 } from '../c25/c2564';
import { Component2565 } from '../c25/c2565';

interface Item854<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode854 { Compact, Expanded, Hidden }

export interface Component854Props extends BaseProps {
  label?: string;
  initialMode?: Mode854;
  children?: ReactNode;
}

function computeItems854(seed: number, size: number): Item854[] {
  const items: Item854[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 187) % 997 });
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

export function Component854({ id, depth, className, onSelect, label = 'Component 854', initialMode = Mode854.Compact }: Component854Props) {
  const [mode, setMode] = useState<Mode854>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems854(187, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode854.Compact ? Mode854.Expanded : Mode854.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode854.Hidden) return null;

  return (
    <section className={classNames('component-854', className, mode === Mode854.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode854.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2563 id={id + '-2563'} depth={depth + 1} onSelect={onSelect} />
        <Component2564 id={id + '-2564'} depth={depth + 1} onSelect={onSelect} />
        <Component2565 id={id + '-2565'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
