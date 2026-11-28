import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1852 } from '../c18/c1852';
import { Component1853 } from '../c18/c1853';
import { Component1854 } from '../c18/c1854';

interface Item617<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode617 { Compact, Expanded, Hidden }

export interface Component617Props extends BaseProps {
  label?: string;
  initialMode?: Mode617;
  children?: ReactNode;
}

function computeItems617(seed: number, size: number): Item617[] {
  const items: Item617[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 994) % 997 });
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

export function Component617({ id, depth, className, onSelect, label = 'Component 617', initialMode = Mode617.Compact }: Component617Props) {
  const [mode, setMode] = useState<Mode617>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems617(994, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode617.Compact ? Mode617.Expanded : Mode617.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode617.Hidden) return null;

  return (
    <section className={classNames('component-617', className, mode === Mode617.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode617.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1852 id={id + '-1852'} depth={depth + 1} onSelect={onSelect} />
        <Component1853 id={id + '-1853'} depth={depth + 1} onSelect={onSelect} />
        <Component1854 id={id + '-1854'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
