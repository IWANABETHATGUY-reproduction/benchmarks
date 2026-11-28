import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1762 } from '../c17/c1762';
import { Component1763 } from '../c17/c1763';
import { Component1764 } from '../c17/c1764';

interface Item587<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode587 { Compact, Expanded, Hidden }

export interface Component587Props extends BaseProps {
  label?: string;
  initialMode?: Mode587;
  children?: ReactNode;
}

function computeItems587(seed: number, size: number): Item587[] {
  const items: Item587[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 444) % 997 });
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

export function Component587({ id, depth, className, onSelect, label = 'Component 587', initialMode = Mode587.Compact }: Component587Props) {
  const [mode, setMode] = useState<Mode587>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems587(444, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode587.Compact ? Mode587.Expanded : Mode587.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode587.Hidden) return null;

  return (
    <section className={classNames('component-587', className, mode === Mode587.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode587.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1762 id={id + '-1762'} depth={depth + 1} onSelect={onSelect} />
        <Component1763 id={id + '-1763'} depth={depth + 1} onSelect={onSelect} />
        <Component1764 id={id + '-1764'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
