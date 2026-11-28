import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1669 } from '../c16/c1669';
import { Component1670 } from '../c16/c1670';
import { Component1671 } from '../c16/c1671';

interface Item556<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode556 { Compact, Expanded, Hidden }

export interface Component556Props extends BaseProps {
  label?: string;
  initialMode?: Mode556;
  children?: ReactNode;
}

function computeItems556(seed: number, size: number): Item556[] {
  const items: Item556[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 945) % 997 });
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

export function Component556({ id, depth, className, onSelect, label = 'Component 556', initialMode = Mode556.Compact }: Component556Props) {
  const [mode, setMode] = useState<Mode556>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems556(945, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode556.Compact ? Mode556.Expanded : Mode556.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode556.Hidden) return null;

  return (
    <section className={classNames('component-556', className, mode === Mode556.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode556.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1669 id={id + '-1669'} depth={depth + 1} onSelect={onSelect} />
        <Component1670 id={id + '-1670'} depth={depth + 1} onSelect={onSelect} />
        <Component1671 id={id + '-1671'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
