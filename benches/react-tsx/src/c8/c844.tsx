import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2533 } from '../c25/c2533';
import { Component2534 } from '../c25/c2534';
import { Component2535 } from '../c25/c2535';

interface Item844<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode844 { Compact, Expanded, Hidden }

export interface Component844Props extends BaseProps {
  label?: string;
  initialMode?: Mode844;
  children?: ReactNode;
}

function computeItems844(seed: number, size: number): Item844[] {
  const items: Item844[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 138) % 997 });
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

export function Component844({ id, depth, className, onSelect, label = 'Component 844', initialMode = Mode844.Compact }: Component844Props) {
  const [mode, setMode] = useState<Mode844>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems844(138, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode844.Compact ? Mode844.Expanded : Mode844.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode844.Hidden) return null;

  return (
    <section className={classNames('component-844', className, mode === Mode844.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode844.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2533 id={id + '-2533'} depth={depth + 1} onSelect={onSelect} />
        <Component2534 id={id + '-2534'} depth={depth + 1} onSelect={onSelect} />
        <Component2535 id={id + '-2535'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
