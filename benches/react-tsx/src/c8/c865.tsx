import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2596 } from '../c25/c2596';
import { Component2597 } from '../c25/c2597';
import { Component2598 } from '../c25/c2598';

interface Item865<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode865 { Compact, Expanded, Hidden }

export interface Component865Props extends BaseProps {
  label?: string;
  initialMode?: Mode865;
  children?: ReactNode;
}

function computeItems865(seed: number, size: number): Item865[] {
  const items: Item865[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 353) % 997 });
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

export function Component865({ id, depth, className, onSelect, label = 'Component 865', initialMode = Mode865.Compact }: Component865Props) {
  const [mode, setMode] = useState<Mode865>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems865(353, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode865.Compact ? Mode865.Expanded : Mode865.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode865.Hidden) return null;

  return (
    <section className={classNames('component-865', className, mode === Mode865.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode865.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2596 id={id + '-2596'} depth={depth + 1} onSelect={onSelect} />
        <Component2597 id={id + '-2597'} depth={depth + 1} onSelect={onSelect} />
        <Component2598 id={id + '-2598'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
