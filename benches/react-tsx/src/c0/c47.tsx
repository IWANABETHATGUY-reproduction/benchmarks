import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component142 } from '../c1/c142';
import { Component143 } from '../c1/c143';
import { Component144 } from '../c1/c144';

interface Item47<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode47 { Compact, Expanded, Hidden }

export interface Component47Props extends BaseProps {
  label?: string;
  initialMode?: Mode47;
  children?: ReactNode;
}

function computeItems47(seed: number, size: number): Item47[] {
  const items: Item47[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 48) % 997 });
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

export function Component47({ id, depth, className, onSelect, label = 'Component 47', initialMode = Mode47.Compact }: Component47Props) {
  const [mode, setMode] = useState<Mode47>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems47(48, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode47.Compact ? Mode47.Expanded : Mode47.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode47.Hidden) return null;

  return (
    <section className={classNames('component-47', className, mode === Mode47.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode47.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component142 id={id + '-142'} depth={depth + 1} onSelect={onSelect} />
        <Component143 id={id + '-143'} depth={depth + 1} onSelect={onSelect} />
        <Component144 id={id + '-144'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
