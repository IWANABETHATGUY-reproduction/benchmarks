import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2086 } from '../c20/c2086';
import { Component2087 } from '../c20/c2087';
import { Component2088 } from '../c20/c2088';

interface Item695<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode695 { Compact, Expanded, Hidden }

export interface Component695Props extends BaseProps {
  label?: string;
  initialMode?: Mode695;
  children?: ReactNode;
}

function computeItems695(seed: number, size: number): Item695[] {
  const items: Item695[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 299) % 997 });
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

export function Component695({ id, depth, className, onSelect, label = 'Component 695', initialMode = Mode695.Compact }: Component695Props) {
  const [mode, setMode] = useState<Mode695>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems695(299, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode695.Compact ? Mode695.Expanded : Mode695.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode695.Hidden) return null;

  return (
    <section className={classNames('component-695', className, mode === Mode695.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode695.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2086 id={id + '-2086'} depth={depth + 1} onSelect={onSelect} />
        <Component2087 id={id + '-2087'} depth={depth + 1} onSelect={onSelect} />
        <Component2088 id={id + '-2088'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
