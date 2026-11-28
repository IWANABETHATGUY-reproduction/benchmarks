import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4852 } from '../c48/c4852';
import { Component4853 } from '../c48/c4853';
import { Component4854 } from '../c48/c4854';

interface Item1617<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1617 { Compact, Expanded, Hidden }

export interface Component1617Props extends BaseProps {
  label?: string;
  initialMode?: Mode1617;
  children?: ReactNode;
}

function computeItems1617(seed: number, size: number): Item1617[] {
  const items: Item1617[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 549) % 997 });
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

export function Component1617({ id, depth, className, onSelect, label = 'Component 1617', initialMode = Mode1617.Compact }: Component1617Props) {
  const [mode, setMode] = useState<Mode1617>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1617(549, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1617.Compact ? Mode1617.Expanded : Mode1617.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1617.Hidden) return null;

  return (
    <section className={classNames('component-1617', className, mode === Mode1617.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1617.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4852 id={id + '-4852'} depth={depth + 1} onSelect={onSelect} />
        <Component4853 id={id + '-4853'} depth={depth + 1} onSelect={onSelect} />
        <Component4854 id={id + '-4854'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
